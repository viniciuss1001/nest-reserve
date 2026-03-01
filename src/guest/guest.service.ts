import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateGuestDto } from "./dto/create-guest.dto";
import { UpdateGuestDto } from "./dto/update-guest.dto";
import { retry } from "rxjs";

@Injectable()
export class GuestService {
	constructor(
		private readonly prisma: PrismaService
	) { }

	async create(data: CreateGuestDto) {
		return this.prisma.guest.create({ data })
	}

	async findAll() {
		return this.prisma.guest.findMany()
	}

	async findOne(id: string) {
		const guest = await this.prisma.guest.findUnique({
			where: { id }
		})

		if (!guest) {
			throw new NotFoundException("Guest not found")
		}

		return guest
	}

	async update(id: string, data: UpdateGuestDto) {
		// verify
		await this.findOne(id)

		return this.prisma.guest.update({
			where: { id },
			data
		})
	}

	async remove(id: string) {
		//verify
		await this.findOne(id)

		return this.prisma.guest.delete({
			where: { id }
		})
	}
}